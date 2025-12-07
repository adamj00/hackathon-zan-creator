package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.BusinessInfo;

public class BusinessInfoFormMapper {
    public static BusinessInfo toEntity(BusinessInfoForm form) {
        if (form == null) return null;
        return BusinessInfo.builder()
                .businessName(form.getBusinessName())
                .nip(form.getNip())
                .regon(form.getRegon())
                .businessAddress(AddressFormMapper.toEntity(form.getBusinessAddress()))
                .businessPhoneNumber(form.getBusinessPhoneNumber())
                .build();
    }
}

