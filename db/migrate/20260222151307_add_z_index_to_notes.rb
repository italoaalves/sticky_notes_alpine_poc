class AddZIndexToNotes < ActiveRecord::Migration[8.0]
  def change
    add_column :notes, :z_index, :integer
  end
end
