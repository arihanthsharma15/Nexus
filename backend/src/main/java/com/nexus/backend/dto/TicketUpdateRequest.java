
package com.nexus.backend.dto;

import com.nexus.backend.entity.TicketPriority;
import com.nexus.backend.entity.TicketStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TicketUpdateRequest {

    @NotBlank(message = "Ticket title is required")
    private String title;

    @NotBlank(message = "Ticket description is required")
    private String description;

    @NotNull(message = "Ticket status is required")
    private TicketStatus status;

    @NotNull(message = "Ticket priority is required")
    private TicketPriority priority;

    public TicketUpdateRequest() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TicketStatus getStatus() {
        return status;
    }

    public void setStatus(TicketStatus status) {
        this.status = status;
    }

    public TicketPriority getPriority() {
        return priority;
    }

    public void setPriority(TicketPriority priority) {
        this.priority = priority;
    }
}
