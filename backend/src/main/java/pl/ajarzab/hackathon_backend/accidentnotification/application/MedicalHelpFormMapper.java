package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.MedicalHelp;

public class MedicalHelpFormMapper {
    public static MedicalHelp toEntity(MedicalHelpForm form) {
        if (form == null) return null;
        return MedicalHelp.builder()
                .provided(form.isProvided())
                .facilityName(form.getFacilityName())
                .facilityAddress(AddressFormMapper.toEntity(form.getFacilityAddress()))
                .build();
    }
}

