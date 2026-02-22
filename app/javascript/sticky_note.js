document.addEventListener("alpine:init", () => {
  window.highestZ = window.highestZ || 10

  Alpine.data("stickyNote", (startX, startY, id, initialContent, initialZ = 10) => ({
    id,
    x: startX,
    y: startY,
    content: initialContent || "",
    editing: false,
    dragging: false,
    offsetX: 0,
    offsetY: 0,
    zIndex: initialZ,

    startDrag(e) {
      if (e.target.tagName === "TEXTAREA") return

      this.dragging = true
      window.highestZ += 1
      this.zIndex = window.highestZ
      this.offsetX = e.clientX - this.x
      this.offsetY = e.clientY - this.y

      this._onDrag = (event) => this.onDrag(event)
      this._onStop = () => this.stopDrag()

      window.addEventListener("mousemove", this._onDrag)
      window.addEventListener("mouseup", this._onStop)
    },

    onDrag(e) {
      if (!this.dragging) return
      this.x = e.clientX - this.offsetX
      this.y = e.clientY - this.offsetY
    },

    stopDrag() {
      this.dragging = false
      window.removeEventListener("mousemove", this._onDrag)
      window.removeEventListener("mouseup", this._onStop)
      this.persist()
    },

    persist() {
      fetch(`/notes/${this.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]').content
        },
        body: JSON.stringify({
          note: { x: this.x, y: this.y, content: this.content, z_index: this.zIndex }
        })
      })
    },

    saveContent() {
      this.editing = false
      this.persist()
    },

    deleteNote() {
      if (!confirm("Are you sure you want to delete this note?")) return
      fetch(`/notes/${this.id}`, {
        method: "DELETE",
        headers: {
          "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]').content
        }
      }).then(() => {
        const el = document.getElementById(`note-${this.id}`)
        if (el) el.remove()
      })
    }
  }))
})
