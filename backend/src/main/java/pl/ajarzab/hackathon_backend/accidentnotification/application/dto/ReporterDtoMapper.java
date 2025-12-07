package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Reporter;

public class ReporterDtoMapper {
    public static ReporterDto fromEntity(Reporter entity) {
        if (entity == null) return null;
        return ReporterDto.builder()
                .type(entity.getType() != null ? entity.getType().name() : null)
                .pesel(entity.getPesel())
                .identityDocument(IdentityDocumentDtoMapper.fromEntity(entity.getIdentityDocument()))
                .firstName(entity.getFirstName())
                .lastName(entity.getLastName())
                .dateOfBirth(entity.getDateOfBirth() != null ? entity.getDateOfBirth().toString() : null)
                .phoneNumber(entity.getPhoneNumber())
                .residenceAddress(AddressDtoMapper.fromEntity(entity.getResidenceAddress()))
                .lastPolishAddress(AddressDtoMapper.fromEntity(entity.getLastPolishAddress()))
                .correspondenceAddress(CorrespondenceAddressDtoMapper.fromEntity(entity.getCorrespondenceAddress()))
                .build();
    }
}
