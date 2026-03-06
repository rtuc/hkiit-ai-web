function validateRitual() {
    const code = document.getElementById('ritual-code').value;
    const pattern = /^[A-Z0-9]{3}-OX-88$/;
    
    if (!pattern.test(code)) {
        alert('INVALID RITUAL CODE!\nFormat: XXX-OX-88\nWhere X=Alphanumeric');
        return false;
    }
    
    alert('RITUAL ACCEPTED\nMachine Spirit Approves');
    return true;
}