// import stripe from "../config/stripe.js";
// import User from "../models/user.model.js";

// export const stripeWebhook=async (req,res) => {
//     const sig=req.headers["stripe-signature"]
//     let event;
//     try {
//         event=stripe.webhooks.constructEvent(
//         req.body,
//         sig,
//         process.env.STRIPE_WEBHOOK_SECRET
//         )
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:"webhook error"})
//     }

//     if(event.type=="checkout.session.completed"){
// const session=event.data.object
// const userId=session.metadata.userId
// const credits=Number(session.metadata.credits)
// const plan=session.metadata.plan

// // await User.findByIdAndUpdate(userId,{
// //     $inc:{credits},
// //     plan
// // })

// await User.findByIdAndUpdate(userId,{
//     $inc:{credits},
//     plan
// })
//     }


    


//     return res.json({received:true})


// }



import stripe from "../config/stripe.js";
import User from "../models/user.model.js";

export const stripeWebhook = async (req, res) => {
  console.log("WEBHOOK CALLED");

  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.log("Signature Error:", error.message);
    return res.status(400).send("Webhook Error");
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    const userId = session.metadata.userId;
    const credits = Number(session.metadata.credits);
    const plan = session.metadata.plan;

    console.log("USER:", userId);
    console.log("CREDITS:", credits);

    await User.findByIdAndUpdate(
      userId,
      {
        $inc: { credits: credits },
        $set: { plan: plan }
      }
    );

    console.log("UPDATED SUCCESS");
  }

  res.json({ received: true });
};