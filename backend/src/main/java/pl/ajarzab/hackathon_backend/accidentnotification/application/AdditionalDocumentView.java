package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.AdditionalDocumentCode;

public record AdditionalDocumentView(
        AdditionalDocumentCode code,
        String name,
        String description,
        String reason,
        boolean required
) {
}

