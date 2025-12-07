package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.IdentityDocument;

public class IdentityDocumentDtoMapper {
    public static IdentityDocumentDto fromEntity(IdentityDocument entity) {
        if (entity == null) return null;
        return IdentityDocumentDto.builder()
                .type(entity.getType() != null ? entity.getType().name() : null)
                .series(entity.getSeries())
                .number(entity.getNumber())
                .build();
    }
}

