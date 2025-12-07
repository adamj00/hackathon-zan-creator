package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.Address;
import pl.ajarzab.hackathon_backend.accidentnotification.application.dto.AddressDto;

public class AddressDtoMapper {
    public static AddressDto fromEntity(Address entity) {
        if (entity == null) return null;
        return AddressDto.builder()
                .street(entity.getStreet())
                .buildingNumber(entity.getBuildingNumber())
                .apartmentNumber(entity.getApartmentNumber())
                .postalCode(entity.getPostalCode())
                .city(entity.getCity())
                .country(entity.getCountry())
                .build();
    }
}
