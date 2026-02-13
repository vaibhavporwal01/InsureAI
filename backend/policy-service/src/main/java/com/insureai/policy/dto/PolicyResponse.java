package com.insureai.policy.dto;

import com.insureai.policy.entity.Policy;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PolicyResponse {
    private UUID id;
    private Policy.PolicyType policyType;
    private BigDecimal coverageAmount;
    private BigDecimal premiumAnnual;
    private Integer durationMonths;
    private Policy.RiskLevel riskLevel;
    private String description;
}
