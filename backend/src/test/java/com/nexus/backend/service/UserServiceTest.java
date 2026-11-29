package com.nexus.backend.service;

import com.nexus.backend.dto.UserRequest;
import com.nexus.backend.dto.UserResponse;
import com.nexus.backend.dto.UserUpdateRequest;
import com.nexus.backend.entity.User;
import com.nexus.backend.entity.UserRole;
import com.nexus.backend.exception.EmailAlreadyExistsException;
import com.nexus.backend.exception.UserNotFoundException;
import com.nexus.backend.repository.UserRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    // 1. CREATE USER
    @Test
    void shouldCreateUserSuccessfully() {

        UserRequest request = new UserRequest();
        request.setFullName("Arihanth Sharma");
        request.setEmail("ARIHANTH@EXAMPLE.COM");
        request.setPassword("password123");

        when(userRepository.existsByEmailIgnoreCase("arihanth@example.com"))
                .thenReturn(false);

        when(passwordEncoder.encode("password123"))
                .thenReturn("encoded-password");

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        UserResponse response = userService.createUser(request);

        assertEquals("Arihanth Sharma", response.getFullName());
        assertEquals("arihanth@example.com", response.getEmail());
        assertEquals(UserRole.CUSTOMER, response.getRole());

        verify(passwordEncoder).encode("password123");
        verify(userRepository).save(any(User.class));
    }

    // 2. DUPLICATE EMAIL
    @Test
    void shouldRejectDuplicateEmail() {

        UserRequest request = new UserRequest();
        request.setFullName("Test User");
        request.setEmail("test@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmailIgnoreCase("test@example.com"))
                .thenReturn(true);

        assertThrows(
                EmailAlreadyExistsException.class,
                () -> userService.createUser(request)
        );

        verify(userRepository, never()).save(any(User.class));
        verify(passwordEncoder, never()).encode(anyString());
    }

    // 3. GET ALL USERS
    @Test
    void shouldReturnAllUsers() {

        User user1 = new User();
        user1.setFullName("User One");

        User user2 = new User();
        user2.setFullName("User Two");

        when(userRepository.findAll())
                .thenReturn(List.of(user1, user2));

        List<UserResponse> result = userService.getAllUsers();

        assertEquals(2, result.size());
        assertEquals("User One", result.get(0).getFullName());
        assertEquals("User Two", result.get(1).getFullName());

        verify(userRepository).findAll();
    }

    // 4. GET USER BY ID
    @Test
    void shouldReturnUserById() {

        User user = new User();
        user.setFullName("Test User");
        user.setEmail("test@example.com");

        when(userRepository.findById(1L))
                .thenReturn(Optional.of(user));

        UserResponse response = userService.getUserById(1L);

        assertEquals("Test User", response.getFullName());
        assertEquals("test@example.com", response.getEmail());

        verify(userRepository).findById(1L);
    }

    // 5. USER NOT FOUND
    @Test
    void shouldThrowExceptionWhenUserDoesNotExist() {

        when(userRepository.findById(999L))
                .thenReturn(Optional.empty());

        assertThrows(
                UserNotFoundException.class,
                () -> userService.getUserById(999L)
        );
    }

    // 6. UPDATE USER
    @Test
    void shouldUpdateUserSuccessfully() {

        User existingUser = new User();
        existingUser.setFullName("Old Name");
        existingUser.setEmail("old@example.com");

        UserUpdateRequest request = new UserUpdateRequest();
        request.setFullName("Updated Name");
        request.setEmail("updated@example.com");

        when(userRepository.findById(1L))
                .thenReturn(Optional.of(existingUser));

        when(userRepository.existsByEmailIgnoreCaseAndIdNot(
                "updated@example.com", 1L))
                .thenReturn(false);

        when(userRepository.save(existingUser))
                .thenReturn(existingUser);

        UserResponse response = userService.updateUser(1L, request);

        assertEquals("Updated Name", response.getFullName());
        assertEquals("updated@example.com", response.getEmail());

        verify(userRepository).save(existingUser);
    }

    // 7. UPDATE WITH DUPLICATE EMAIL
    @Test
    void shouldRejectDuplicateEmailDuringUpdate() {

        User existingUser = new User();
        existingUser.setEmail("old@example.com");

        UserUpdateRequest request = new UserUpdateRequest();
        request.setFullName("Updated Name");
        request.setEmail("taken@example.com");

        when(userRepository.findById(1L))
                .thenReturn(Optional.of(existingUser));

        when(userRepository.existsByEmailIgnoreCaseAndIdNot(
                "taken@example.com", 1L))
                .thenReturn(true);

        assertThrows(
                EmailAlreadyExistsException.class,
                () -> userService.updateUser(1L, request)
        );

        verify(userRepository, never()).save(any(User.class));
    }

    // 8. DELETE USER
    @Test
    void shouldDeleteUserSuccessfully() {

        User user = new User();
        user.setFullName("User to delete");

        when(userRepository.findById(1L))
                .thenReturn(Optional.of(user));

        userService.deleteUser(1L);

        verify(userRepository).delete(user);
    }

    // 9. DELETE NON-EXISTING USER
    @Test
    void shouldThrowExceptionWhenDeletingNonExistingUser() {

        when(userRepository.findById(999L))
                .thenReturn(Optional.empty());

        assertThrows(
                UserNotFoundException.class,
                () -> userService.deleteUser(999L)
        );

        verify(userRepository, never()).delete(any(User.class));
    }
}