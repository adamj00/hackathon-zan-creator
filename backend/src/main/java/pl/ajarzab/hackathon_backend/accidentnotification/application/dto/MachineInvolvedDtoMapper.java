package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.MachineInvolved;

public class MachineInvolvedDtoMapper {
    public static MachineInvolvedDto fromEntity(MachineInvolved entity) {
        if (entity == null) return null;
        return MachineInvolvedDto.builder()
                .name(entity.getName())
                .type(entity.getType())
                .build();
    }
}

