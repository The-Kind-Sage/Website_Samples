package com.mediconnectpro.backend.dto;

import com.mediconnectpro.backend.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

public class AuthDtos {

    @Data
    public static class SignUpRequest {
        @NotBlank
        private String firstName;

        @NotBlank
        private String lastName;

        @Email
        @NotBlank
        private String email;

        @NotBlank
        @Size(min = 8)
        private String password;

        private String phone;

        @NotBlank
        private String userType; // PATIENT, PROVIDER, ADMIN
    }

    @Data
    public static class SignInRequest {
        @Email
        @NotBlank
        private String email;

        @NotBlank
        private String password;
    }

    @Data
    public static class AuthResponse {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;
        private String userType;

        public static AuthResponse fromUser(User user) {
            AuthResponse r = new AuthResponse();
            r.id = user.getId();
            r.firstName = user.getFirstName();
            r.lastName = user.getLastName();
            r.email = user.getEmail();
            r.userType = user.getUserType().name();
            return r;
        }
    }
}
