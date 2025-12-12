function validatePhone(phoneNumberString) {
    if (!phoneNumberString || phoneNumberString.length !== 6) {
        return { isValid: false, message: "Numara 6 haneli olmalıdır." };
    }

    const digits = phoneNumberString.split('').map(Number);

    const a1 = digits[0];
    const a2 = digits[1];
    const a3 = digits[2];
    const a4 = digits[3];
    const a5 = digits[4];
    const a6 = digits[5];

    const hasNonZeroDigit = digits.some(d => d !== 0);
    if (!hasNonZeroDigit) {
        return { isValid: false, message: "Numara sadece sıfırlardan oluşamaz." };
    }

    const sumOdd = a1 + a3 + a5;
    const sumEven = a2 + a4 + a6;

    if (sumOdd !== sumEven) {
        return { isValid: false, message: "Tek hanelerin toplamı çift hanelerin toplamına eşit değil." };
    }
    const sumFirst = a1 + a2 + a3;
    const sumLast = a4 + a5 + a6;

    if (sumFirst !== sumLast) {
        return { isValid: false, message: "İlk 3 hanenin toplamı son 3 hanenin toplamına eşit değil." };
    }

    return { isValid: true, message: "Numara geçerli." };
}

module.exports = validatePhone;