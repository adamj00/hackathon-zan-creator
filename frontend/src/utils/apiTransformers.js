// Transform form data to API format
export const transformToApi = {
  // Convert time string (HH:MM) to "HH:mm:ss" format
  timeToString(timeString) {
    if (!timeString) return null;
    // Input format: "HH:MM" from HTML time input
    // Output format: "HH:mm:ss"
    return `${timeString}:00`;
  },

  // Convert "HH:mm:ss" string to time string (HH:MM)
  stringToTime(timeString) {
    if (!timeString) return '';
    // Input format: "HH:mm:ss"
    // Output format: "HH:MM" for HTML time input
    return timeString.substring(0, 5);
  },

  // Injured Person
  injuredPerson(data) {
    return {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      phoneNumber: data.phoneNumber || '',
      dateOfBirth: data.dateOfBirth || null,
      identityDocument: data.identityDocument ? {
        type: data.identityDocument.type || 'ID_CARD',
        series: data.identityDocument.series || '',
        number: data.identityDocument.number || '',
      } : null,
      pesel: data.pesel || '',
      residenceAddress: this.address(data.residenceAddress),
      lastPolishAddressSameAsResidenceAddress: data.lastPolishAddressSameAsResidenceAddress || false,
      lastPolishAddress: this.address(data.lastPolishAddress),
      correspondenceAddressSameAsResidenceAddress: data.correspondenceAddressSameAsResidenceAddress || false,
      correspondenceAddress: this.correspondenceAddress(data.correspondenceAddress),
    };
  },

  // Business Info
  businessInfo(data) {
    return {
      businessName: data.businessName || '',
      nip: data.nip || '',
      regon: data.regon || '',
      businessAddress: this.address(data.businessAddress),
      businessPhoneNumber: data.businessPhoneNumber || '',
      pkdCode: data.pkdCode || '',
    };
  },

  // Reporter
  reporter(data, isInjuredPerson = false) {
    return {
      type: isInjuredPerson ? 'INJURED_PERSON' : 'ATTORNEY',
      pesel: data.pesel || '',
      identityDocument: data.identityDocument ? {
        type: data.identityDocument.type || 'ID_CARD',
        series: data.identityDocument.series || '',
        number: data.identityDocument.number || '',
      } : null,
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      dateOfBirth: data.dateOfBirth || null,
      phoneNumber: data.phoneNumber || '',
      residenceAddress: this.address(data.residenceAddress),
      lastPolishAddress: this.address(data.lastPolishAddress),
      correspondenceAddress: this.correspondenceAddress(data.correspondenceAddress),
    };
  },

  // Accident Details
  accidentDetails(data, proceedingData) {
    return {
      accidentDate: data.accidentDate || null,
      accidentTime: this.timeToString(data.accidentTime),
      placeDescription: data.placeDescription || '',
      plannedWorkStartTime: this.timeToString(data.plannedWorkStartTime),
      plannedWorkEndTime: this.timeToString(data.plannedWorkEndTime),
      injuriesDescription: data.injuriesDescription || '',
      circumstancesDescription: data.circumstancesDescription || '',
      causeDescription: data.causeDescription || '',
      medicalHelp: data.medicalHelp ? {
        provided: data.medicalHelp.provided || false,
        facilityName: data.medicalHelp.facilityName || '',
        facilityAddress: this.address(data.medicalHelp.facilityAddress),
      } : null,
      proceeding: proceedingData ? this.proceeding(proceedingData) : null,
      machineInvolved: data.machineInvolved || false,
      machine: null, // Machine is sent separately via /machine endpoint
    };
  },

  // Proceeding Info
  proceeding(data) {
    if (!data || !data.initiated) return null;
    return {
      authorityType: data.authorityType || 'POLICE',
      authorityName: data.authorityName || '',
      authorityAddress: this.address(data.authorityAddress),
      caseNumber: data.caseNumber || '',
      status: data.status || 'IN_PROGRESS',
    };
  },

  // Machine
  machine(data) {
    return {
      name: data.name || '',
      type: data.type || '',
      productionDate: data.productionDate || null,
      workingProperly: data.workingProperly !== undefined ? data.workingProperly : true,
      usedAccordingToManual: data.usedAccordingToManual !== undefined ? data.usedAccordingToManual : true,
      hasCertificate: data.hasCertificate !== undefined ? data.hasCertificate : true,
      registeredAsFixedAsset: data.registeredAsFixedAsset !== undefined ? data.registeredAsFixedAsset : false,
      usageDescription: data.usageDescription || '',
    };
  },

  // Witness
  witness(data) {
    return {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      address: this.address(data.address),
      phoneNumber: data.phoneNumber || '',
    };
  },

  // Address
  address(data) {
    if (!data) return null;
    return {
      street: data.street || '',
      buildingNumber: data.buildingNumber || '',
      apartmentNumber: data.apartmentNumber || '',
      postalCode: data.postalCode || '',
      city: data.city || '',
      country: data.country || '',
    };
  },

  // Correspondence Address
  correspondenceAddress(data) {
    if (!data) return null;
    const result = {
      type: data.type || 'STANDARD'
    };
    
    if (data.type === 'STANDARD' && data.standardAddress) {
      result.standardAddress = this.address(data.standardAddress);
    } else if (data.type === 'POSTE_RESTANTE' && data.posteRestanteOfficeName) {
      result.posteRestanteOfficeName = data.posteRestanteOfficeName;
    } else if (data.type === 'PO_BOX' && data.poBoxNumber) {
      result.poBoxNumber = data.poBoxNumber;
    }
    
    return result;
  },
};

// Transform API data to form format
export const transformFromApi = {
  // Convert "HH:mm:ss" string to time string (HH:MM)
  stringToTime(timeString) {
    if (!timeString) return '';
    // Input format: "HH:mm:ss"
    // Output format: "HH:MM" for HTML time input
    return timeString.substring(0, 5);
  },

  // Injured Person
  injuredPerson(data) {
    if (!data) {
      return {
        firstName: '',
        lastName: '',
        pesel: '',
        dateOfBirth: '',
        placeOfBirth: '',
        phoneNumber: '',
        identityDocument: { type: 'ID_CARD', series: '', number: '' },
        residenceAddress: {},
        lastPolishAddressSameAsResidenceAddress: false,
        lastPolishAddress: {},
        correspondenceAddressSameAsResidenceAddress: false,
        correspondenceAddress: { type: 'STANDARD', standardAddress: {} }
      };
    }
    return {
      id: data.id,
      pesel: data.pesel || '',
      identityDocument: data.identityDocument || { type: 'ID_CARD', series: '', number: '' },
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      dateOfBirth: data.dateOfBirth || '',
      placeOfBirth: data.placeOfBirth || '',
      phoneNumber: data.phoneNumber || '',
      residenceAddress: data.residenceAddress || {},
      lastPolishAddressSameAsResidenceAddress: data.lastPolishAddressSameAsResidenceAddress || false,
      lastPolishAddress: data.lastPolishAddress || {},
      correspondenceAddressSameAsResidenceAddress: data.correspondenceAddressSameAsResidenceAddress || false,
      correspondenceAddress: data.correspondenceAddress || { type: 'STANDARD', standardAddress: {} },
    };
  },

  // Business Info
  businessInfo(data) {
    if (!data) {
      return {
        businessName: '',
        nip: '',
        regon: '',
        businessAddress: {},
        businessPhoneNumber: '',
        pkdCode: ''
      };
    }
    return {
      id: data.id,
      businessName: data.businessName || '',
      nip: data.nip || '',
      regon: data.regon || '',
      businessAddress: data.businessAddress || {},
      businessPhoneNumber: data.businessPhoneNumber || '',
      pkdCode: data.pkdCode || '',
    };
  },

  // Reporter
  reporter(data) {
    if (!data) {
      return {
        firstName: '',
        lastName: '',
        pesel: '',
        dateOfBirth: '',
        phoneNumber: '',
        identityDocument: { type: 'ID_CARD', series: '', number: '' },
        isInjuredPerson: false,
        residenceAddress: {},
        lastPolishAddress: {},
        correspondenceAddress: { type: 'STANDARD', standardAddress: {} }
      };
    }
    return {
      id: data.id,
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      pesel: data.pesel || '',
      dateOfBirth: data.dateOfBirth || '',
      identityDocument: data.identityDocument || { type: 'ID_CARD', series: '', number: '' },
      phoneNumber: data.phoneNumber || '',
      isInjuredPerson: data.type === 'INJURED_PERSON',
      residenceAddress: data.residenceAddress || {},
      lastPolishAddress: data.lastPolishAddress || {},
      correspondenceAddress: data.correspondenceAddress || { type: 'STANDARD', standardAddress: {} },
    };
  },

  // Accident Details
  accidentDetails(data) {
    if (!data) {
      return {
        accidentDate: '',
        accidentTime: '',
        placeDescription: '',
        plannedWorkStartTime: '',
        plannedWorkEndTime: '',
        injuriesDescription: '',
        circumstancesDescription: '',
        causeDescription: '',
        medicalHelp: { provided: false, facilityName: '', facilityAddress: {} },
        machineInvolved: false
      };
    }
    return {
      id: data.id,
      accidentDate: data.accidentDate || '',
      accidentTime: this.stringToTime(data.accidentTime),
      placeDescription: data.placeDescription || '',
      plannedWorkStartTime: this.stringToTime(data.plannedWorkStartTime),
      plannedWorkEndTime: this.stringToTime(data.plannedWorkEndTime),
      injuriesDescription: data.injuriesDescription || '',
      circumstancesDescription: data.circumstancesDescription || '',
      causeDescription: data.causeDescription || '',
      medicalHelp: data.medicalHelp || { provided: false, facilityName: '', facilityAddress: {} },
      machineInvolved: data.machineInvolved || false,
    };
  },

  // Proceeding Info
  proceeding(data) {
    if (!data) {
      return {
        initiated: false,
        authorityType: 'POLICE',
        authorityName: '',
        authorityAddress: {},
        caseNumber: '',
        status: 'IN_PROGRESS'
      };
    }
    return {
      id: data.id,
      initiated: !!data.id || false,
      authorityType: data.authorityType || 'POLICE',
      authorityName: data.authorityName || '',
      authorityAddress: data.authorityAddress || {},
      caseNumber: data.caseNumber || '',
      status: data.status || 'IN_PROGRESS',
    };
  },

  // Machine
  machine(data) {
    if (!data) {
      return {
        name: '',
        type: '',
        productionDate: '',
        workingProperly: true,
        usedAccordingToManual: true,
        hasCertificate: true,
        registeredAsFixedAsset: false,
        usageDescription: ''
      };
    }
    return {
      id: data.id,
      name: data.name || '',
      type: data.type || '',
      productionDate: data.productionDate || '',
      workingProperly: data.workingProperly !== undefined ? data.workingProperly : true,
      usedAccordingToManual: data.usedAccordingToManual !== undefined ? data.usedAccordingToManual : true,
      hasCertificate: data.hasCertificate !== undefined ? data.hasCertificate : true,
      registeredAsFixedAsset: data.registeredAsFixedAsset !== undefined ? data.registeredAsFixedAsset : false,
      usageDescription: data.usageDescription || '',
    };
  },

  // Witness
  witness(data) {
    if (!data) {
      return {
        firstName: '',
        lastName: '',
        address: {},
        phoneNumber: ''
      };
    }
    return {
      id: data.id,
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      address: data.address || {},
      phoneNumber: data.phoneNumber || '',
    };
  },
};
