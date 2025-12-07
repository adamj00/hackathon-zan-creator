package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.MedicalHelp;

public class MedicalHelpDtoMapper {
    public static MedicalHelpDto fromEntity(MedicalHelp entity) {
        if (entity == null) return null;
        return MedicalHelpDto.builder()
                .provided(entity.isProvided())
                .facilityName(entity.getFacilityName())
                .facilityAddress(AddressDtoMapper.fromEntity(entity.getFacilityAddress()))
                .build();
    }
}

