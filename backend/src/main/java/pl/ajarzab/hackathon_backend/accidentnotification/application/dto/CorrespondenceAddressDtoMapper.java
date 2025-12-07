package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.CorrespondenceAddress;

public class CorrespondenceAddressDtoMapper {
    public static CorrespondenceAddressDto fromEntity(CorrespondenceAddress entity) {
        if (entity == null) return null;
        return CorrespondenceAddressDto.builder()
                .type(entity.getType() != null ? entity.getType().name() : null)
                .standardAddress(AddressDtoMapper.fromEntity(entity.getStandardAddress()))
                .posteRestanteOfficeName(entity.getPosteRestanteOfficeName())
                .poBoxNumber(entity.getPoBoxNumber())
                .build();
    }
}
