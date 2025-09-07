export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured <span className="highlight">Projects</span>
      </h2>

      <div className="projects-grid">
        {/* Project 1 */}
        <div className="project-card">
          <img
            src="/images/wellpick.png"
            alt="E-commerce (Well-Pick) Website"
            className="project-image"
          />
          <div className="project-content">
            <h3>E-commerce Website (Well-Pick)</h3>
            <p>
              Well-Pick is a modern E-commerce website built with HTML, CSS, and
              JavaScript, featuring a clean, responsive design. It includes a
              unique "Shop Through List" feature which will allows users in future to upload a
              list which will instantly add matching items to their cart.
            </p>
            <ul>
              <li>User authentication & profile management</li>
              <li>Product catalog with advanced search & filters</li>
              <li>Shopping cart & wishlist functionality</li>
              <li>Discounts, coupons & promotional offers</li>
              <li>
                Future feature: List-based purchasing (customers can upload
                their shopping list and place orders directly)
              </li>
            </ul>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a
                href="https://shadanwar2004.github.io/Well-Pick/"
                target="_blank"
                rel="noreferrer"
              >
                Watch Live
              </a>
              <a
                href="https://github.com/shadanwar2004/Well-Pick"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img
            src="/images/bmi.png"
            alt="BMI Calculator Website"
            className="project-image"
          />
          <div className="project-content">
            <h3>BMI-Calculator</h3>
            <p>
              BMI Calculator is a simple, responsive web app built with HTML, CSS, and JavaScript. It allows users to input their height and weight to instantly calculate and display their Body Mass Index (BMI) along with a health category. The clean design ensures an intuitive user experience across devices.
            </p>
            <ul>
              <li>Personalized BMI calculation based on weight, height</li>
<li>Healthy weight & BMI category guidance (underweight, normal, overweight, obese)</li>
            </ul>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a
                href="https://shadanwar2004.github.io/BMI-Calculator/"
                target="_blank"
                rel="noreferrer"
              >
                Watch Live
              </a>
              <a
                href="https://github.com/shadanwar2004/BMI-Calculator"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <img
            src="/images/tictactoegame.png"
            alt="Tic Tac Toe Game Website"
            className="project-image"
          />
          <div className="project-content">
            <h3>Tic Tac Toe Game</h3>
            <p>
              Tic Tac Toe Game is an interactive, responsive web app built with HTML, CSS, and JavaScript. It allows two players to take turns marking Xs and Os on a 3×3 grid, instantly checking for a win, draw, or ongoing game state. The intuitive interface, smooth animations, and responsive design provide a seamless experience across devices, making it fun and easy to play for users of all ages.
            </p>
            <ul>
             <li>Single-player mode with AI opponent</li>
<li>Interactive UI with hover & click effects</li>
            </ul>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a
                href="https://shadanwar2004.github.io/TIC-TAC-TOE-GAME/"
                target="_blank"
                rel="noreferrer"
              >
                Watch Live
              </a>
              <a
                href="https://github.com/shadanwar2004/TIC-TAC-TOE-GAME"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <img
            src="/images/todowebapp.png"
            alt="To Do App Website"
            className="project-image"
          />
          <div className="project-content">
            <h3>To Do Web-App</h3>
            <p>
              To-Do Web App is a simple, responsive application built with HTML, CSS, and JavaScript. It allows users to add, edit, and delete tasks, helping them stay organized and manage their daily activities efficiently. With a clean design and intuitive interface.
            </p>
            <ul>
              
<li>Create, edit, and delete tasks.</li>

            </ul>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a
                href="https://shadanwar2004.github.io/To-Do-Web-App/"
                target="_blank"
                rel="noreferrer"
              >
                Watch Live
              </a>
              <a
                href="https://github.com/shadanwar2004/To-Do-Web-App"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Project 5 */}
        <div className="project-card">
          <img
            src="/images/spotify.png"
            alt="Spotify Clone Website"
            className="project-image"
          />
          <div className="project-content">
            <h3>Spotify-Clone</h3>
            <p>
             It's a Frontend Spotify Clone built with HTML and CSS, featuring little bit responsive design and a clean layout inspired by Spotify's interface.</p>
            <ul>
              <li>User interface mimicking Spotify’s look & feel</li>
<li>Hover effects, animations, and interactive UI components</li>

            </ul>
            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
            </div>
            <div className="project-links">
              <a
                href="https://shadanwar2004.github.io/Spotify-Clone/"
                target="_blank"
                rel="noreferrer"
              >
                Watch Live
              </a>
              <a
                href="https://github.com/shadanwar2004/Spotify-Clone"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
