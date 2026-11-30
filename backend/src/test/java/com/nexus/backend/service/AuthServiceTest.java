package com.nexus.backend.service;

import com.nexus.backend.dto.LoginRequest;
import com.nexus.backend.dto.LoginResponse;
import com.nexus.backend.entity.User;
import com.nexus.backend.entity.UserRole;
import com.nexus.backend.exception.InvalidCredentialsException;
import com.nexus.backend.repository.UserRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    private LoginRequest createRequest(String email, String password) {

        LoginRequest request = new LoginRequest();
        request.setEmail(email);
        request.setPassword(password);

        return request;
    }

    private User createUser() {

        User user = new User();

        user.setId(1L);
        user.setFullName("Test Customer");
        user.setEmail("customer@example.com");
        user.setPasswordHash("encoded-password");
        user.setRole(UserRole.CUSTOMER);

        return user;
    }

    @Test
    void loginShouldSucceedWithValidCredentials() {

        User user = createUser();

        LoginRequest request = createRequest(
                " CUSTOMER@EXAMPLE.COM ",
                "Password123"
        );

        when(userRepository.findByEmailIgnoreCase(
                "customer@example.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                "Password123",
                "encoded-password"))
                .thenReturn(true);

        when(jwtService.generateToken(user))
                .thenReturn("mock.jwt.token");

        when(jwtService.getExpirationSeconds())
                .thenReturn(900L);

        LoginResponse response = authService.login(request);

        assertEquals("mock.jwt.token", response.getAccessToken());
        assertEquals("Bearer", response.getTokenType());
        assertEquals(900L, response.getExpiresIn());

        verify(passwordEncoder).matches(
                "Password123",
                "encoded-password"
        );
    }

    @Test
    void loginShouldFailWhenUserDoesNotExist() {

        LoginRequest request = createRequest(
                "unknown@example.com",
                "Password123"
        );

        when(userRepository.findByEmailIgnoreCase(
                "unknown@example.com"))
                .thenReturn(Optional.empty());

        assertThrows(
                InvalidCredentialsException.class,
                () -> authService.login(request)
        );

        verifyNoInteractions(jwtService);
        verifyNoInteractions(passwordEncoder);
    }

    @Test
    void loginShouldFailWithIncorrectPassword() {

        User user = createUser();

        LoginRequest request = createRequest(
                "customer@example.com",
                "WrongPassword"
        );

        when(userRepository.findByEmailIgnoreCase(
                "customer@example.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches(
                "WrongPassword",
                "encoded-password"))
                .thenReturn(false);

        assertThrows(
                InvalidCredentialsException.class,
                () -> authService.login(request)
        );

        verifyNoInteractions(jwtService);
    }
}
