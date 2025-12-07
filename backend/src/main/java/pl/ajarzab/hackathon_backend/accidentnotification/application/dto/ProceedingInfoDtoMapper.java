package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.ProceedingInfo;

public class ProceedingInfoDtoMapper {
    public static ProceedingInfoDto fromEntity(ProceedingInfo entity) {
        if (entity == null) return null;
        return ProceedingInfoDto.builder()
                .authorityType(entity.getAuthorityType() != null ? entity.getAuthorityType().name() : null)
                .authorityName(entity.getAuthorityName())
                .authorityAddress(AddressDtoMapper.fromEntity(entity.getAuthorityAddress()))
                .caseNumber(entity.getCaseNumber())
                .status(entity.getStatus() != null ? entity.getStatus().name() : null)
                .build();
    }
}
