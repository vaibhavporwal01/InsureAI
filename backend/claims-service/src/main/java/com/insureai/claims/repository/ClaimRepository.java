package com.insureai.claims.repository;

import com.insureai.claims.entity.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, UUID> {
    List<Claim> findByUserPolicyId(UUID userPolicyId);
    List<Claim> findByStatus(Claim.ClaimStatus status);
}
