export function AboutPage() {
  return (
    <div className="screen-page biography">
      <p className="eyebrow">About me</p>
      <h2>
        Christ Rile <em>Parinasan</em>
      </h2>
      <p className="intro">
        I&apos;m a software engineer. I like working on both sides of a web app,
        from the interface people click through to the code that handles each
        request.
      </p>
      <dl>
        <dt>Front end</dt>
        <dd>React, TypeScript</dd>
        <dt>Back end</dt>
        <dd>Python, Django</dd>
      </dl>
      <small className="music-credit">
        SpongeBob SquarePants Closing Theme (1997) by Steve Belfer
      </small>
    </div>
  );
}
