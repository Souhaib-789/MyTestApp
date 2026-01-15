const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;


export const validateLogin = ( email: string, password: string) => {
  if (!email)
    return 'Please enter your email';

  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }

  if (!password) {
    return 'Please enter your password';
  }

  if (!passwordRegex.test(password)) {
    return 'Password must be at least 8 characters and include uppercase, lowercase, and number';
  }

  return null; 
};

export const validateSignup = (name: string, email: string, password: string, retypePassword: string) => {
  if (!name){
    return 'Please enter your name';
  }

  if (!email){
    return 'Please enter your email';
  }

  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }

  if (!password) {
    return 'Please enter your password';
  }

  if (!passwordRegex.test(password)) {
    return 'Password must be at least 8 characters and include uppercase, lowercase, and number';
  }

  if(password !== retypePassword){
    return 'Passwords do not match';
  }

  return null; 
};