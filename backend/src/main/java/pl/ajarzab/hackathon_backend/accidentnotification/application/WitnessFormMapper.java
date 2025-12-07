package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Witness;

public class WitnessFormMapper {
    public static Witness toEntity(WitnessForm form) {
        if (form == null) return null;
        return Witness.builder()
                .firstName(form.getFirstName())
                .lastName(form.getLastName())
                .address(AddressFormMapper.toEntity(form.getAddress()))
                .phoneNumber(form.getPhoneNumber())
                .build();
    }
}

