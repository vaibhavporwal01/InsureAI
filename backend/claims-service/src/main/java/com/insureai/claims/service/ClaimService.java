package com.insureai.claims.service;

import com.insureai.claims.dto.ClaimRequest;
import com.insureai.claims.dto.ClaimResponse;
import com.insureai.claims.dto.DocumentUploadRequest;
import com.insureai.claims.entity.Claim;
import com.insureai.claims.entity.ClaimDocument;
import com.insureai.claims.repository.ClaimDocumentRepository;
import com.insureai.claims.repository.ClaimRepository;
import com.insureai.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ClaimService {

    private final ClaimRepository claimRepository;
    private final ClaimDocumentRepository claimDocumentRepository;
    private final FraudDetectionEngine fraudDetectionEngine;

    @Transactional
    public ClaimResponse submitClaim(ClaimRequest request) {
        log.info("Submitting claim for user policy: {}", request.getUserPolicyId());

        String claimNumber = generateClaimNumber();

        Claim claim = Claim.builder()
                .userPolicyId(request.getUserPolicyId())
                .claimNumber(claimNumber)
                .claimAmount(request.getClaimAmount())
                .status(Claim.ClaimStatus.SUBMITTED)
                .description(request.getDescription())
                .build();

        Claim savedClaim = claimRepository.save(claim);
        log.info("Claim submitted with number: {}", claimNumber);

        return mapToResponse(savedClaim, List.of());
    }

    @Transactional(readOnly = true)
    public ClaimResponse getClaimById(UUID id) {
        log.info("Fetching claim with ID: {}", id);

        Claim claim = claimRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Claim not found with ID: " + id));

        List<ClaimDocument> documents = claimDocumentRepository.findByClaimId(id);
        List<String> fraudFlags = fraudDetectionEngine.detectFraudFlags(
                claim,
                BigDecimal.valueOf(100000),  // Default coverage amount
                LocalDateTime.now().minusMonths(6)  // Default policy start
        );

        return mapToResponse(claim, fraudFlags);
    }

    @Transactional(readOnly = true)
    public List<ClaimResponse> getUserClaims(UUID userPolicyId) {
        log.info("Fetching claims for user policy: {}", userPolicyId);

        return claimRepository.findByUserPolicyId(userPolicyId)
                .stream()
                .map(claim -> {
                    List<String> fraudFlags = fraudDetectionEngine.detectFraudFlags(
                            claim,
                            BigDecimal.valueOf(100000),
                            LocalDateTime.now().minusMonths(6)
                    );
                    return mapToResponse(claim, fraudFlags);
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public void uploadDocument(UUID claimId, DocumentUploadRequest request) {
        log.info("Uploading document for claim: {}", claimId);

        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new ResourceNotFoundException("Claim not found"));

        ClaimDocument document = ClaimDocument.builder()
                .claimId(claimId)
                .documentUrl(request.getDocumentUrl())
                .documentType(ClaimDocument.DocumentType.valueOf(request.getDocumentType()))
                .build();

        claimDocumentRepository.save(document);
        log.info("Document uploaded for claim: {}", claimId);
    }

    @Transactional(readOnly = true)
    public List<ClaimResponse> getClaimsForReview() {
        log.info("Fetching claims pending review");

        return claimRepository.findByStatus(Claim.ClaimStatus.SUBMITTED)
                .stream()
                .map(claim -> {
                    List<String> fraudFlags = fraudDetectionEngine.detectFraudFlags(
                            claim,
                            BigDecimal.valueOf(100000),
                            LocalDateTime.now().minusMonths(6)
                    );
                    return mapToResponse(claim, fraudFlags);
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public ClaimResponse updateClaimStatus(UUID claimId, String status, UUID reviewedBy) {
        log.info("Updating claim {} status to: {}", claimId, status);

        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new ResourceNotFoundException("Claim not found"));

        claim.setStatus(Claim.ClaimStatus.valueOf(status));
        claim.setReviewedDate(LocalDateTime.now());
        claim.setReviewedBy(reviewedBy);

        Claim updatedClaim = claimRepository.save(claim);
        log.info("Claim status updated: {}", status);

        return mapToResponse(updatedClaim, List.of());
    }

    private ClaimResponse mapToResponse(Claim claim, List<String> fraudFlags) {
        return ClaimResponse.builder()
                .id(claim.getId())
                .userPolicyId(claim.getUserPolicyId())
                .claimNumber(claim.getClaimNumber())
                .claimAmount(claim.getClaimAmount())
                .status(claim.getStatus().toString())
                .description(claim.getDescription())
                .submittedDate(claim.getSubmittedDate())
                .reviewedDate(claim.getReviewedDate())
                .reviewedBy(claim.getReviewedBy())
                .fraudFlags(fraudFlags)
                .build();
    }

    private String generateClaimNumber() {
        return "CLM-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8);
    }
}
