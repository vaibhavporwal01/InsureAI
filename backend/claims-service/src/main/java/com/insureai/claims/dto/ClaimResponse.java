package com.insureai.claims.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClaimResponse {
    private UUID id;
    private UUID userPolicyId;
    private String claimNumber;
    private BigDecimal claimAmount;
    private String status;
    private String description;
    private LocalDateTime submittedDate;
    private LocalDateTime reviewedDate;
    private UUID reviewedBy;
    private List<String> fraudFlags;
}
