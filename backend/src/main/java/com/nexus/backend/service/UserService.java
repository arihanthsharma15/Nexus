package com.nexus.backend.service;

import com.nexus.backend.dto.UserRequest;
import com.nexus.backend.dto.UserResponse;
import com.nexus.backend.dto.UserUpdateRequest;
import com.nexus.backend.entity.User;
import com.nexus.backend.entity.UserRole;
import com.nexus.backend.exception.EmailAlreadyExistsException;
import com.nexus.backend.exception.UserNotFoundException;
import com.nexus.backend.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Create a new user
    public UserResponse createUser(UserRequest request) {

        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new EmailAlreadyExistsException(
                    "Email is already registered: " + email);
        }

        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        // Public registration always creates a CUSTOMER.
        user.setRole(UserRole.CUSTOMER);

        User savedUser = userRepository.save(user);

        return mapToResponse(savedUser);
    }

    // Retrieve all users
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Retrieve user by ID
    public UserResponse getUserById(Long id) {

        User user = findUserById(id);

        return mapToResponse(user);
    }

    // Update user profile
    public UserResponse updateUser(Long id, UserUpdateRequest request) {

        User existingUser = findUserById(id);

        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new EmailAlreadyExistsException(
                    "Email is already registered: " + email);
        }

        existingUser.setFullName(request.getFullName().trim());
        existingUser.setEmail(email);

        User updatedUser = userRepository.save(existingUser);

        return mapToResponse(updatedUser);
    }

    // Delete user
    public void deleteUser(Long id) {

        User existingUser = findUserById(id);

        userRepository.delete(existingUser);
    }

    private User findUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID: " + id));
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }

    // Entity to Response DTO mapping
    private UserResponse mapToResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setCreatedAt(user.getCreatedAt());

        return response;
    }
}