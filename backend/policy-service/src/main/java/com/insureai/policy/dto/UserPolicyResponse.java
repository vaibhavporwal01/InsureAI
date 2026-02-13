package com.insureai.policy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserPolicyResponse {
    private UUID id;
    private UUID userId;
    private UUID policyId;
    private String policyNumber;
    private LocalDate startDate;
    private LocalDate endDate;
    private String status;
    private String policyType;
    private BigDecimal coverageAmount;
    private BigDecimal premiumAnnual;
}
