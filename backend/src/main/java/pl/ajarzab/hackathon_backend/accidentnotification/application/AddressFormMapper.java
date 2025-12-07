package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Address;

public class AddressFormMapper {
    public static Address toEntity(AddressForm form) {
        if (form == null) return null;
        return Address.builder()
                .street(form.getStreet())
                .buildingNumber(form.getBuildingNumber())
                .apartmentNumber(form.getApartmentNumber())
                .postalCode(form.getPostalCode())
                .city(form.getCity())
                .country(form.getCountry())
                .build();
    }
}

