package com.insureai.policy.controller;

import com.insureai.policy.dto.*;
import com.insureai.policy.entity.UserPolicy;
import com.insureai.policy.service.PolicyService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@RestController
@RequestMapping("/api/policies")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PolicyController {

    private final PolicyService policyService;

    @GetMapping
    public ResponseEntity<List<PolicyResponse>> getAllPolicies() {
        log.info("GET /api/policies - Get all policies");
        return ResponseEntity.ok(policyService.getAllPolicies());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PolicyResponse> getPolicyById(@PathVariable UUID id) {
        log.info("GET /api/policies/{} - Get policy by ID", id);
        return ResponseEntity.ok(policyService.getPolicyById(id));
    }

    @PostMapping
    public ResponseEntity<PolicyResponse> createPolicy(@RequestBody PolicyRequest request) {
        log.info("POST /api/policies - Create new policy");
        return ResponseEntity.status(HttpStatus.CREATED).body(policyService.createPolicy(request));
    }

    @PostMapping("/recommend")
    public ResponseEntity<RecommendedPoliciesResponse> getRecommendedPolicies(
            @RequestBody RecommendationRequest request) {
        log.info("POST /api/policies/recommend - Get policy recommendations");
        return ResponseEntity.ok(
                policyService.getRecommendedPolicies(
                        request.getFirstName(),
                        request.getLastName(),
                        request.getDateOfBirth(),
                        request.getPhone(),
                        request.getAdditionalInfo()
                )
        );
    }

    @PostMapping("/buy")
    public ResponseEntity<UserPolicyResponse> buyPolicy(@RequestBody BuyPolicyRequest request) {
        log.info("POST /api/policies/buy - User {} buying policy {}", request.getUserId(), request.getPolicyId());
        UserPolicy userPolicy = policyService.buyPolicy(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(mapToUserPolicyResponse(userPolicy));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<UserPolicyResponse>> getUserPolicies(@PathVariable UUID userId) {
        log.info("GET /api/policies/user/{} - Get user policies", userId);
        List<UserPolicy> userPolicies = policyService.getUserPolicies(userId);
        return ResponseEntity.ok(
                userPolicies.stream()
                        .map(this::mapToUserPolicyResponse)
                        .toList()
        );
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Policy Service is running");
    }

    private UserPolicyResponse mapToUserPolicyResponse(UserPolicy userPolicy) {
        return UserPolicyResponse.builder()
                .id(userPolicy.getId())
                .userId(userPolicy.getUserId())
                .policyId(userPolicy.getPolicy().getId())
                .policyNumber(userPolicy.getPolicyNumber())
                .startDate(userPolicy.getStartDate())
                .endDate(userPolicy.getEndDate())
                .status(userPolicy.getStatus().toString())
                .policyType(userPolicy.getPolicy().getPolicyType().toString())
                .coverageAmount(userPolicy.getPolicy().getCoverageAmount())
                .premiumAnnual(userPolicy.getPolicy().getPremiumAnnual())
                .build();
    }

    public record RecommendationRequest(
            String firstName,
            String lastName,
            LocalDate dateOfBirth,
            String phone,
            Map<String, Object> additionalInfo
    ) {}
}
