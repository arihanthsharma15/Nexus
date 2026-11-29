
package com.nexus.backend.controller;

import com.nexus.backend.dto.TicketRequest;
import com.nexus.backend.dto.TicketResponse;
import com.nexus.backend.dto.TicketUpdateRequest;
import com.nexus.backend.service.TicketService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    // Create a new ticket
    @PostMapping
    public TicketResponse createTicket(
            @Valid @RequestBody TicketRequest request) {

        return ticketService.createTicket(request);
    }

    // Get all tickets
    @GetMapping
    public List<TicketResponse> getAllTickets() {

        return ticketService.getAllTickets();
    }

    // Get ticket by ID
    @GetMapping("/{id}")
    public TicketResponse getTicketById(@PathVariable Long id) {

        return ticketService.getTicketById(id);
    }

    // Update ticket
    @PutMapping("/{id}")
    public TicketResponse updateTicket(
            @PathVariable Long id,
            @Valid @RequestBody TicketUpdateRequest request) {

        return ticketService.updateTicket(id, request);
    }

    // Delete ticket
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {

        ticketService.deleteTicket(id);

        return ResponseEntity.noContent().build();
    }
}
