package com.insureai.claims.controller;

import com.insureai.claims.dto.ClaimRequest;
import com.insureai.claims.dto.ClaimResponse;
import com.insureai.claims.dto.DocumentUploadRequest;
import com.insureai.claims.service.ClaimService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@Slf4j
@RestController
@RequestMapping("/api/claims")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class ClaimController {

    private final ClaimService claimService;

    @PostMapping
    public ResponseEntity<ClaimResponse> submitClaim(@RequestBody ClaimRequest request) {
        log.info("POST /api/claims - Submit new claim");
        return ResponseEntity.status(HttpStatus.CREATED).body(claimService.submitClaim(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClaimResponse> getClaimById(@PathVariable UUID id) {
        log.info("GET /api/claims/{} - Get claim by ID", id);
        return ResponseEntity.ok(claimService.getClaimById(id));
    }

    @GetMapping("/user/{userPolicyId}")
    public ResponseEntity<List<ClaimResponse>> getUserClaims(@PathVariable UUID userPolicyId) {
        log.info("GET /api/claims/user/{} - Get user claims", userPolicyId);
        return ResponseEntity.ok(claimService.getUserClaims(userPolicyId));
    }

    @PostMapping("/{id}/documents")
    public ResponseEntity<String> uploadDocument(
            @PathVariable UUID id,
            @RequestBody DocumentUploadRequest request) {
        log.info("POST /api/claims/{}/documents - Upload document", id);
        claimService.uploadDocument(id, request);
        return ResponseEntity.status(HttpStatus.CREATED).body("Document uploaded successfully");
    }

    @GetMapping("/review")
    public ResponseEntity<List<ClaimResponse>> getClaimsForReview() {
        log.info("GET /api/claims/review - Get claims for review");
        return ResponseEntity.ok(claimService.getClaimsForReview());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ClaimResponse> updateClaimStatus(
            @PathVariable UUID id,
            @RequestBody StatusUpdateRequest request) {
        log.info("PUT /api/claims/{}/status - Update claim status", id);
        return ResponseEntity.ok(claimService.updateClaimStatus(id, request.getStatus(), request.getReviewedBy()));
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Claims Service is running");
    }

    public record StatusUpdateRequest(String status, UUID reviewedBy) {}
}
