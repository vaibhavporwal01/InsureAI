package com.insureai.policy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecommendedPoliciesResponse {
    private List<PolicyResponse> recommendedPolicies;
    private String recommendationReason;
    private List<String> suggestedAddOns;
}
