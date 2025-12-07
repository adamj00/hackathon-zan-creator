package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.CorrespondenceAddress;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.CorrespondenceAddressType;

public class CorrespondenceAddressFormMapper {
    public static CorrespondenceAddress toEntity(CorrespondenceAddressForm form) {
        if (form == null) return null;
        return CorrespondenceAddress.builder()
                .type(form.getType() != null ? CorrespondenceAddressType.valueOf(form.getType()) : null)
                .standardAddress(AddressFormMapper.toEntity(form.getStandardAddress()))
                .posteRestanteOfficeName(form.getPosteRestanteOfficeName())
                .poBoxNumber(form.getPoBoxNumber())
                .build();
    }
}

