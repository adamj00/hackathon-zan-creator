package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.BusinessInfo;

public class BusinessInfoDtoMapper {
    public static BusinessInfoDto fromEntity(BusinessInfo entity) {
        if (entity == null) return null;
        return BusinessInfoDto.builder()
                .businessName(entity.getBusinessName())
                .nip(entity.getNip())
                .regon(entity.getRegon())
                .businessAddress(AddressDtoMapper.fromEntity(entity.getBusinessAddress()))
                .businessPhoneNumber(entity.getBusinessPhoneNumber())
                .build();
    }
}

