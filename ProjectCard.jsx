function ProjectCard({ title, progress, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-6 shadow-lg cursor-pointer hover:scale-105 transition duration-300"
    >
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>

      <p className="text-gray-600">
        AI Pulse Score: {progress}%
      </p>
    </div>
  );
}

export default ProjectCard;