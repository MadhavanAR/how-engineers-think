# Communicate!

## Know Your Audience

Having the best ideas or writing the best code is useless if you cannot convey your meaning to others effectively. To be effective, you must know your audience. You cannot simply dump technical data on everyone; you must translate your idea into the specific benefits that matter to the person you are talking to.

## The idea

Communication isn't just about talking–it's about making sure your message is understood. Different people care about different things. When you talk to a Product Manager, they care about user impact and business value. When you talk to another engineer, they care about technical details. When you write code, you're communicating with future developers who will read and maintain your work.

Think of it like this: if you're explaining a recipe to a chef, you can use technical terms like "sauté" and "braise." But if you're explaining the same recipe to someone who's never cooked, you need to use simpler words and explain each step. That's what knowing your audience means–speaking in a way that your listener understands and cares about.

## Real-world scenario

You want to implement a new automated crash-reporting system for your company's mobile app. This will require two weeks of development time. You need to convince the Product Manager (who is focused on releasing new features) to let you pause feature work to build this tool.

If you're like the immature engineer, you focus only on what you find interesting (the technology). You might say: "I need to pause the roadmap to integrate the Sentry SDK because it uses better stack-trace symbolication and supports NDK unwinding for our C++ layer." The Product Manager hears "technical mumbo-jumbo" and "delay," so they reject the request.

But if you're like the pragmatic engineer, you identify the audience's needs and interests. You would say: "Currently, we spend 10 hours a week guessing why the app crashes. If we spend two weeks building this reporter, we will see exactly where crashes happen. This will reduce user churn and free up developer time for new features next month." You also choose your moment, asking when the manager is not stressed or distracted, rather than ambushing them at 6:00 PM on a Friday.

## Where you'll see this in real projects

- When writing design documents, you write an "Executive Summary" for management and detailed "API Specs" for engineers, tailoring the content to different readers
- When your backend returns clear, helpful error messages (like "Password must contain a number") rather than crashing with a generic "500 Server Error," effectively communicating with the frontend developer
- When writing Git commit messages, instead of writing "fixed bug," a communicative engineer writes "Fixed race condition in user login to prevent session timeout," providing context for future maintainers
- When writing code, clear variable names and function names communicate intent without needing comments, while cryptic code forces future developers to guess what you meant
