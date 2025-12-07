package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.InjuredPerson;

public class InjuredPersonDtoMapper {
    public static InjuredPersonDto fromEntity(InjuredPerson entity) {
        if (entity == null) return null;
        return InjuredPersonDto.builder()
                .firstName(entity.getFirstName())
                .lastName(entity.getLastName())
                .phoneNumber(entity.getPhoneNumber())
                .pesel(entity.getPesel())
                .dateOfBirth(entity.getDateOfBirth() != null ? entity.getDateOfBirth().toString() : null)
                .residenceAddress(AddressDtoMapper.fromEntity(entity.getResidenceAddress()))
                .lastPolishAddress(AddressDtoMapper.fromEntity(entity.getLastPolishAddress()))
                .correspondenceAddress(CorrespondenceAddressDtoMapper.fromEntity(entity.getCorrespondenceAddress()))
                .identityDocument(IdentityDocumentDtoMapper.fromEntity(entity.getIdentityDocument()))
                .lastPolishAddressSameAsResidenceAddress(entity.isLastPolishAddressSameAsResidenceAddress())
                .correspondenceAddressSameAsResidenceAddress(entity.isCorrespondenceAddressSameAsResidenceAddress())
                .build();
    }
}
