// export const sendAutoReply = async (email: string, name: string) => {
//     try {
//       const res = await fetch('https://api.brevo.com/v3/smtp/email', {
//         method: 'POST',
//         headers: {
//           'api-key': process.env.BREVO_API_KEY || '',
//           'Content-Type': 'application/json',
//           'Accept': 'application/json',
//         },
//         body: JSON.stringify({
//           sender: {
//             name: 'НЕВАСТРОЙ',
//             email: process.env.BREVO_SENDER_EMAIL || 'vodichka2006@gmail.com',
//           },
//           to: [{ email }],
//           subject: 'Ваша заявка принята',
//           htmlContent: `
//             <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//               <h2>Здравствуйте, ${name}!</h2>
//               <p>Спасибо за заявку. Мы получили её и уже обрабатываем.</p>
//               <p>Наш менеджер свяжется с вами в ближайшее время.</p>
//               <br>
//               <p>С уважением,<br>Команда НЕВАСТРОЙ</p>
//             </div>
//           `,
//         }),
//       });
  
//       if (!res.ok) {
//         const errText = await res.text();
//         console.error('❌ Brevo error:', res.status, errText);
//         return;
//       }
  
//       const data = await res.json();
//       console.log(`✅ Письмо ушло на ${email}, messageId:`, data.messageId);
//     } catch (error) {
//       console.error('❌ Ошибка отправки через Brevo:', error);
//     }
//   };