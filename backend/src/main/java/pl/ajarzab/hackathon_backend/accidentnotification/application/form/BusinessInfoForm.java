package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class BusinessInfoForm {
    private String businessName;
    private String nip;
    private String regon;
    private AddressForm businessAddress;
    private String businessPhoneNumber;
}
