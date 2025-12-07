package pl.ajarzab.hackathon_backend.accidentnotification.application.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class BusinessInfoDto {
    String businessName;
    String nip;
    String regon;
    AddressDto businessAddress;
    String businessPhoneNumber;
}

