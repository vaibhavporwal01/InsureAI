package com.insureai.policy.repository;

import com.insureai.policy.entity.UserPolicy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface UserPolicyRepository extends JpaRepository<UserPolicy, UUID> {
    List<UserPolicy> findByUserId(UUID userId);
}
