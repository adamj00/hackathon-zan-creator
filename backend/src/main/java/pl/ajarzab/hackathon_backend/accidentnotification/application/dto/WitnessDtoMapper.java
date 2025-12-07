package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Witness;

public class WitnessDtoMapper {
    public static WitnessDto fromEntity(Witness entity) {
        if (entity == null) return null;
        return WitnessDto.builder()
                .firstName(entity.getFirstName())
                .lastName(entity.getLastName())
                .phoneNumber(entity.getPhoneNumber())
                .build();
    }
}

