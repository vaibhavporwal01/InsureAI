package com.insureai.claims.service;

import com.insureai.claims.entity.Claim;
import com.insureai.claims.repository.ClaimRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class FraudDetectionEngine {

    private final ClaimRepository claimRepository;

    public List<String> detectFraudFlags(
            Claim claim,
            BigDecimal policyCoverageAmount,
            LocalDateTime policyStartDate) {

        List<String> flags = new ArrayList<>();
        log.debug("Analyzing claim {} for fraud indicators", claim.getId());

        // Flag 1: Multiple claims within 7 days
        LocalDateTime sevenDaysAgo = LocalDateTime.now().minusDays(7);
        List<Claim> recentClaims = claimRepository.findByUserPolicyId(claim.getUserPolicyId())
                .stream()
                .filter(c -> !c.getId().equals(claim.getId()))
                .filter(c -> c.getSubmittedDate().isAfter(sevenDaysAgo))
                .toList();

        if (recentClaims.size() >= 1) {
            flags.add("Multiple claims within 7 days (" + (recentClaims.size() + 1) + " total)");
            log.warn("Fraud flag: Multiple claims within 7 days");
        }

        // Flag 2: Claim amount > 150% of policy coverage
        if (claim.getClaimAmount().compareTo(policyCoverageAmount.multiply(BigDecimal.valueOf(1.5))) > 0) {
            flags.add("Claim amount exceeds 150% of coverage limit");
            log.warn("Fraud flag: Claim amount exceeds 150% of coverage");
        }

        // Flag 3: Claim amount > $50k without proper documents
        if (claim.getClaimAmount().compareTo(BigDecimal.valueOf(50000)) > 0) {
            flags.add("Large claim amount (>$50k) - requires document verification");
            log.warn("Fraud flag: Large claim amount without verification");
        }

        // Flag 4: Claim submitted within 30 days of policy purchase
        if (claim.getSubmittedDate().isBefore(policyStartDate.plusDays(30))) {
            flags.add("Claim submitted within 30 days of policy purchase");
            log.warn("Fraud flag: Early claim submission");
        }

        if (flags.isEmpty()) {
            log.debug("No fraud flags detected for claim {}", claim.getId());
        } else {
            log.warn("Fraud flags detected for claim {}: {}", claim.getId(), flags);
        }

        return flags;
    }
}
