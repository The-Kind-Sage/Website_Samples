package com.mediconnectpro.backend.repository;

import com.mediconnectpro.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    // ✅ Use enum type, no IgnoreCase
    List<User> findByUserType(User.UserType userType);
}