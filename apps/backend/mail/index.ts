import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY!);

export const sendSigninEmail = async (to: string, token: string) => {
    resend.emails.send({
        from: 'onboarding@resend.dev',
        to: to,
        subject: 'Your OTP to login',
        html: `<center>
            <h1>Please click here to login</h1>
            <a target="_blank" href="${process.env.BACKEND_URL}/api/v1/signin/post?token=${token}">Click here</button>
        </center>`
      });
      
}