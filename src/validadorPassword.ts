export function validarPassword(password: string): string {
  if (password.length === 0) {
    return "Inválida: contraseña vacía";
  } else if (password.length < 6) {
    return "Rechazada: muy corta";
  } else if (password.length > 12) {
    return "Rechazada: muy larga";
  }

  const tieneLetra = /[a-zA-Z]/.test(password);
  const tieneNumero = /\d/.test(password);

  if (!tieneLetra || !tieneNumero) {
    return "Rechazada: debe contener letras y números";
  }

  return "Aceptada";
}
