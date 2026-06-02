import "./ZimAnimation.css";

export default function ZimAnimation() {
  const zimHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <script src="https://zimjs.org/cdn/1.5/createjs.js"></script>
        <script src="https://zimjs.org/cdn/019/zim_min.js"></script>
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #f4f3ec;
          }
        </style>
      </head>
      <body>
        <script>
          const frame = new Frame("fit", 640, 420, "#f4f3ec", "#ffffff");

          frame.on("ready", () => {
            const stage = frame.stage;

            const path = new Squiggle({
              color: "#6c63ff",
              onTop: false
            }).sca(2).center(stage);

            new Circle(30, "red")
              .center(stage)
              .animate({
                props: { path: path },
                rewind: true,
                loop: true,
                time: 4
              });

            new Label({
              text: "ZIM Framework Animation Demo",
              size: 18,
              font: "Arial",
              color: "#2d2a32"
            }).pos(20, 20);

            stage.update();
          });
        </script>
      </body>
    </html>
  `;

  return (
    <div className="zim-animation">
      <iframe
        className="zim-animation__iframe"
        title="ZIM Animation Demo"
        srcDoc={zimHTML}
      ></iframe>
    </div>
  );
}