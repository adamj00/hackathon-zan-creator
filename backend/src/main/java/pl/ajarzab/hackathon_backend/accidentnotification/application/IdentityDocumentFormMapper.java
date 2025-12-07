package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.IdentityDocument;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.IdentityDocumentType;

public class IdentityDocumentFormMapper {
    public static IdentityDocument toEntity(IdentityDocumentForm form) {
        if (form == null) return null;
        return IdentityDocument.builder()
                .type(form.getType() != null ? IdentityDocumentType.valueOf(form.getType()) : null)
                .series(form.getSeries())
                .number(form.getNumber())
                .build();
    }
}

