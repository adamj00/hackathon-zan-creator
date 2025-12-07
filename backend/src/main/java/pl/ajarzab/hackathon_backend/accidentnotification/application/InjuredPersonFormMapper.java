package pl.ajarzab.hackathon_backend.accidentnotification.application;

import pl.ajarzab.hackathon_backend.accidentnotification.domain.*;

public class InjuredPersonFormMapper {
    public static InjuredPerson toEntity(InjuredPersonForm form) {
        if (form == null) return null;
        return InjuredPerson.builder()
                .pesel(form.getPesel())
                .identityDocument(IdentityDocumentFormMapper.toEntity(form.getIdentityDocument()))
                .firstName(form.getFirstName())
                .lastName(form.getLastName())
                .dateOfBirth(form.getDateOfBirth())
                .phoneNumber(form.getPhoneNumber())
                .residenceAddress(AddressFormMapper.toEntity(form.getResidenceAddress()))
                .correspondenceAddressSameAsResidenceAddress(form.isCorrespondenceAddressSameAsResidenceAddress())
                .lastPolishAddressSameAsResidenceAddress(form.isLastPolishAddressSameAsResidenceAddress())
                .lastPolishAddress(AddressFormMapper.toEntity(form.getLastPolishAddress()))
                .correspondenceAddress(CorrespondenceAddressFormMapper.toEntity(form.getCorrespondenceAddress()))
                .build();
    }
}

