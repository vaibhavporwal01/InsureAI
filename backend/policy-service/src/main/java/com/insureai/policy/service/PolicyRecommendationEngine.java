package com.insureai.policy.service;

import com.insureai.policy.dto.RecommendedPoliciesResponse;
import com.insureai.policy.entity.Policy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.Period;
import java.util.*;

@Slf4j
@Component
public class PolicyRecommendationEngine {

    public RecommendedPoliciesResponse generateRecommendations(
            String firstName,
            String lastName,
            LocalDate dateOfBirth,
            String phone,
            Map<String, Object> additionalInfo,
            List<Policy> availablePolicies) {

        log.info("Generating recommendations for user: {} {}", firstName, lastName);

        List<Policy> recommendedPolicies = new ArrayList<>();
        List<String> suggestedAddOns = new ArrayList<>();
        StringBuilder reason = new StringBuilder();

        // Calculate age
        int age = calculateAge(dateOfBirth);
        log.debug("User age: {}", age);

        // Age-based health recommendations
        if (age < 30) {
            recommendedPolicies.addAll(
                    availablePolicies.stream()
                            .filter(p -> p.getPolicyType() == Policy.PolicyType.HEALTH)
                            .filter(p -> p.getRiskLevel() == Policy.RiskLevel.LOW)
                            .toList()
            );
            reason.append("Based on age profile (under 30), basic health coverage recommended with discount eligible. ");
            suggestedAddOns.add("Critical Illness Coverage");
        } else if (age >= 30 && age < 50) {
            recommendedPolicies.addAll(
                    availablePolicies.stream()
                            .filter(p -> p.getPolicyType() == Policy.PolicyType.HEALTH)
                            .filter(p -> p.getRiskLevel() == Policy.RiskLevel.MEDIUM)
                            .toList()
            );
            reason.append("Based on age profile (30-50), premium health coverage with comprehensive benefits recommended. ");
            suggestedAddOns.add("Hospitalization Coverage");
            suggestedAddOns.add("Outpatient Services");
        } else {
            recommendedPolicies.addAll(
                    availablePolicies.stream()
                            .filter(p -> p.getPolicyType() == Policy.PolicyType.HEALTH)
                            .filter(p -> p.getRiskLevel() == Policy.RiskLevel.HIGH)
                            .toList()
            );
            reason.append("Based on age profile (50+), comprehensive health coverage with enhanced protection recommended. ");
            suggestedAddOns.add("Senior Care Coverage");
            suggestedAddOns.add("Regular Health Checkups");
        }

        // Check for dependents/family info
        if (additionalInfo != null && additionalInfo.containsKey("dependents")) {
            Boolean hasDependents = (Boolean) additionalInfo.get("dependents");
            if (hasDependents != null && hasDependents) {
                recommendedPolicies.addAll(
                        availablePolicies.stream()
                                .filter(p -> p.getPolicyType() == Policy.PolicyType.LIFE)
                                .toList()
                );
                reason.append("Life insurance recommended for family protection. ");
                suggestedAddOns.add("Family Protection Plan");
            }
        }

        // Check for vehicle information
        if (additionalInfo != null && additionalInfo.containsKey("hasVehicle")) {
            Boolean hasVehicle = (Boolean) additionalInfo.get("hasVehicle");
            if (hasVehicle != null && hasVehicle) {
                recommendedPolicies.addAll(
                        availablePolicies.stream()
                                .filter(p -> p.getPolicyType() == Policy.PolicyType.VEHICLE)
                                .toList()
                );
                reason.append("Vehicle insurance is mandatory and recommended. ");
                suggestedAddOns.add("Comprehensive Coverage");
                suggestedAddOns.add("Third-Party Liability");
            }
        }

        // Ensure we have at least some recommendations
        if (recommendedPolicies.isEmpty()) {
            recommendedPolicies.addAll(availablePolicies.stream().limit(3).toList());
            reason.append("General policies based on availability. ");
        }

        // Remove duplicates
        recommendedPolicies = new ArrayList<>(new HashSet<>(recommendedPolicies));
        suggestedAddOns = new ArrayList<>(new HashSet<>(suggestedAddOns));

        log.info("Generated {} recommendations with {} add-ons", recommendedPolicies.size(), suggestedAddOns.size());

        return RecommendedPoliciesResponse.builder()
                .recommendedPolicies(
                        recommendedPolicies.stream()
                                .map(this::mapPolicyToResponse)
                                .toList()
                )
                .recommendationReason(reason.toString().trim())
                .suggestedAddOns(suggestedAddOns)
                .build();
    }

    private int calculateAge(LocalDate dateOfBirth) {
        if (dateOfBirth == null) {
            return 0;
        }
        return Period.between(dateOfBirth, LocalDate.now()).getYears();
    }

    private com.insureai.policy.dto.PolicyResponse mapPolicyToResponse(Policy policy) {
        return com.insureai.policy.dto.PolicyResponse.builder()
                .id(policy.getId())
                .policyType(policy.getPolicyType())
                .coverageAmount(policy.getCoverageAmount())
                .premiumAnnual(policy.getPremiumAnnual())
                .durationMonths(policy.getDurationMonths())
                .riskLevel(policy.getRiskLevel())
                .description(policy.getDescription())
                .build();
    }
}
