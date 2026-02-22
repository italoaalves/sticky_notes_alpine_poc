class NotesController < ApplicationController
  before_action :set_note, only: [ :update, :destroy ]

  def index
    @notes = Note.all
    @note = Note.new
  end

  def create
    highest_z = Note.maximum(:z_index) || 0
    last_note = Note.order(created_at: :desc).first

    # Default position
    x = 100
    y = 100

    if last_note
      x = last_note.x + 30
      y = last_note.y + 30
    end

    @note = Note.new(note_params)
    @note.z_index = highest_z + 1
    @note.x = x
    @note.y = y

    if @note.save
      respond_to do |format|
        format.turbo_stream
        format.html { redirect_to notes_path }
      end
    end
  end

  def update
    if @note.update(note_params)
      head :ok
    else
      head :unprocessable_entity
    end
  end

  def destroy
    @note.destroy
    head :ok
  end

  private

  def set_note
    @note = Note.find(params[:id])
  end

  def note_params
    params.require(:note).permit(:x, :y, :content, :z_index)
  end
end
