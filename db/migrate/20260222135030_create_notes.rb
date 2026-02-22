class CreateNotes < ActiveRecord::Migration[8.0]
  def change
    create_table :notes do |t|
      t.text :content
      t.integer :x
      t.integer :y

      t.timestamps
    end
  end
end
