import { Injectable, BadRequestException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';

@Injectable()
export class AuthService {
  constructor(private supabase: SupabaseService) {}

  async signup(dto: SignupDto) {
    const { email, password, fullName } = dto;

    const { data, error } = await this.supabase.client.auth.signUp({
      email,
      password,
    });

    if (error || !data.user) {
      console.error('Supabase signup error:', error);
      throw new BadRequestException(error?.message || 'Signup failed');
    }

    // Insert profile
    const { error: profileError } = await this.supabase.client
      .from('profiles')
      .insert({
        id: data.user.id,
        email,
        full_name: fullName,
        password: password,
      });

    if (profileError) {
      console.error('Profile creation error:', profileError);
      throw new BadRequestException(
        'User created but profile failed: ' + profileError.message,
      );
    }

    return { message: 'Signup successful', userId: data.user.id };
  }

  async login(dto: LoginDto) {
    const { email, password } = dto;

    const { data, error } = await this.supabase.client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new BadRequestException(error.message);

    return data.session;
  }

  async logout() {
    await this.supabase.client.auth.signOut();
    return { message: 'Logged out' };
  }
}
