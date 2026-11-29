
package com.nexus.backend.service;

import com.nexus.backend.dto.TicketRequest;
import com.nexus.backend.dto.TicketResponse;
import com.nexus.backend.dto.TicketUpdateRequest;
import com.nexus.backend.entity.Ticket;
import com.nexus.backend.entity.TicketStatus;
import com.nexus.backend.exception.TicketNotFoundException;
import com.nexus.backend.repository.TicketRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    // Create a new ticket
    public TicketResponse createTicket(TicketRequest request) {

        Ticket ticket = new Ticket();

        ticket.setTitle(request.getTitle());
        ticket.setDescription(request.getDescription());
        ticket.setPriority(request.getPriority());
        ticket.setStatus(TicketStatus.OPEN);

        Ticket savedTicket = ticketRepository.save(ticket);

        return mapToResponse(savedTicket);
    }

    // Retrieve all tickets
    public List<TicketResponse> getAllTickets() {

        return ticketRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Retrieve ticket by ID
    public TicketResponse getTicketById(Long id) {

        Ticket ticket = findTicketById(id);

        return mapToResponse(ticket);
    }

    // Update an existing ticket
    public TicketResponse updateTicket(
            Long id,
            TicketUpdateRequest request) {

        Ticket existingTicket = findTicketById(id);

        existingTicket.setTitle(request.getTitle());
        existingTicket.setDescription(request.getDescription());
        existingTicket.setStatus(request.getStatus());
        existingTicket.setPriority(request.getPriority());

        Ticket updatedTicket = ticketRepository.save(existingTicket);

        return mapToResponse(updatedTicket);
    }

    // Delete an existing ticket
    public void deleteTicket(Long id) {

        Ticket existingTicket = findTicketById(id);

        ticketRepository.delete(existingTicket);
    }

    // Find ticket or throw exception
    private Ticket findTicketById(Long id) {

        return ticketRepository.findById(id)
                .orElseThrow(() ->
                        new TicketNotFoundException(
                                "Ticket not found with ID: " + id));
    }

    // Manual Entity to Response DTO mapping
    private TicketResponse mapToResponse(Ticket ticket) {

        TicketResponse response = new TicketResponse();

        response.setId(ticket.getId());
        response.setTitle(ticket.getTitle());
        response.setDescription(ticket.getDescription());
        response.setStatus(ticket.getStatus());
        response.setPriority(ticket.getPriority());
        response.setCreatedAt(ticket.getCreatedAt());

        return response;
    }
}
