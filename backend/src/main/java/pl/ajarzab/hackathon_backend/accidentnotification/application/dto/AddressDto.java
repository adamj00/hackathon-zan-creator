package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class AddressDto {
    String street;
    String buildingNumber;
    String apartmentNumber;
    String postalCode;
    String city;
    String country;
}

