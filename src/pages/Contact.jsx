export default function Contact() {
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-bold">Book a Discovery Call</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          {/* Replace with your scheduler embed (Cal.com/Calendly) */}
          <iframe
            src="https://cal.com/your-handle?embed=1"
            className="w-full h-[900px] border-0 rounded-xl"
            title="Scheduler"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Prefer email?</h2>
          <form action="https://formspree.io/f/yourid" method="POST" className="mt-4 grid gap-3 max-w-md">
            <input name="name" placeholder="Your name" className="border rounded-xl px-3 py-2" required />
            <input type="email" name="email" placeholder="Work email" className="border rounded-xl px-3 py-2" required />
            <textarea name="message" placeholder="What are you trying to accomplish?" className="border rounded-xl px-3 py-2" rows="6"/>
            <button className="btn btn-primary">Send</button>
          </form>
        </div>
      </div>
    </section>
  )
}
