package com.insureai.policy.service;

import com.insureai.common.exception.ResourceNotFoundException;
import com.insureai.policy.dto.BuyPolicyRequest;
import com.insureai.policy.dto.PolicyRequest;
import com.insureai.policy.dto.PolicyResponse;
import com.insureai.policy.dto.RecommendedPoliciesResponse;
import com.insureai.policy.entity.Policy;
import com.insureai.policy.entity.UserPolicy;
import com.insureai.policy.repository.PolicyRepository;
import com.insureai.policy.repository.UserPolicyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class PolicyService {

    private final PolicyRepository policyRepository;
    private final UserPolicyRepository userPolicyRepository;
    private final PolicyRecommendationEngine recommendationEngine;

    @Transactional(readOnly = true)
    public List<PolicyResponse> getAllPolicies() {
        log.info("Fetching all policies");
        return policyRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public PolicyResponse getPolicyById(UUID id) {
        log.info("Fetching policy with ID: {}", id);
        Policy policy = policyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Policy not found with ID: " + id));
        return mapToResponse(policy);
    }

    @Transactional
    public PolicyResponse createPolicy(PolicyRequest request) {
        log.info("Creating new policy of type: {}", request.getPolicyType());
        Policy policy = Policy.builder()
                .policyType(request.getPolicyType())
                .coverageAmount(request.getCoverageAmount())
                .premiumAnnual(request.getPremiumAnnual())
                .durationMonths(request.getDurationMonths())
                .riskLevel(request.getRiskLevel())
                .description(request.getDescription())
                .build();

        Policy savedPolicy = policyRepository.save(policy);
        log.info("Policy created with ID: {}", savedPolicy.getId());
        return mapToResponse(savedPolicy);
    }

    @Transactional(readOnly = true)
    public RecommendedPoliciesResponse getRecommendedPolicies(
            String firstName,
            String lastName,
            LocalDate dateOfBirth,
            String phone,
            Map<String, Object> additionalInfo) {

        log.info("Getting recommendations for user: {} {}", firstName, lastName);
        List<Policy> availablePolicies = policyRepository.findAll();

        return recommendationEngine.generateRecommendations(
                firstName,
                lastName,
                dateOfBirth,
                phone,
                additionalInfo,
                availablePolicies
        );
    }

    @Transactional
    public UserPolicy buyPolicy(BuyPolicyRequest request) {
        log.info("User {} buying policy {}", request.getUserId(), request.getPolicyId());

        Policy policy = policyRepository.findById(request.getPolicyId())
                .orElseThrow(() -> new ResourceNotFoundException("Policy not found"));

        String policyNumber = generatePolicyNumber();

        UserPolicy userPolicy = UserPolicy.builder()
                .userId(request.getUserId())
                .policy(policy)
                .policyNumber(policyNumber)
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusMonths(policy.getDurationMonths()))
                .status(UserPolicy.PolicyStatus.ACTIVE)
                .build();

        UserPolicy savedUserPolicy = userPolicyRepository.save(userPolicy);
        log.info("Policy purchased successfully with policy number: {}", policyNumber);
        return savedUserPolicy;
    }

    @Transactional(readOnly = true)
    public List<UserPolicy> getUserPolicies(UUID userId) {
        log.info("Fetching policies for user: {}", userId);
        return userPolicyRepository.findByUserId(userId);
    }

    private PolicyResponse mapToResponse(Policy policy) {
        return PolicyResponse.builder()
                .id(policy.getId())
                .policyType(policy.getPolicyType())
                .coverageAmount(policy.getCoverageAmount())
                .premiumAnnual(policy.getPremiumAnnual())
                .durationMonths(policy.getDurationMonths())
                .riskLevel(policy.getRiskLevel())
                .description(policy.getDescription())
                .build();
    }

    private String generatePolicyNumber() {
        return "POL-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8);
    }
}
