export default function Stats() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-3 gap-4 py-12 border-t border-white/10 border-b border-white/10">
        <div className="text-center py-6">
          <div className="text-4xl font-head font-black text-primary mb-1">
            2<span className="text-purple-500">+</span>
          </div>
          <div className="text-sm text-secondary font-medium">Years Experience</div>
        </div>
        <div className="text-center py-6">
          <div className="text-4xl font-head font-black text-primary mb-1">
            15<span className="text-purple-500">+</span>
          </div>
          <div className="text-sm text-secondary font-medium">Projects Completed</div>
        </div>
        <div className="text-center py-6">
          <div className="text-4xl font-head font-black text-primary mb-1">
            10<span className="text-purple-500">+</span>
          </div>
          <div className="text-sm text-secondary font-medium">Happy Clients</div>
        </div>
      </div>
    </div>
  );
}